{
  description = "bunnynet-typescript — Bunny.net TypeScript libraries (pnpm workspace, Deno-asserted)";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = import nixpkgs { inherit system; };

        # tsc-rs (github:pingdotgg/ts-rust): the experimental Rust port of the
        # TypeScript 7 compiler, with the Effect language-service diagnostics
        # built in. It is the second engine behind `pnpm lint:ts-rs`; `tsc`
        # (npm) is the first. Both run the same tsconfig.lint.json.
        #
        # Keep `version` and the linux-x64 hash in sync with
        # .github/workflows/ci.yml, which downloads the same release.
        tsc-rs =
          let
            version = "0.8.0";
            assets = {
              aarch64-darwin = { name = "darwin-arm64"; hash = "sha256-kwrCUrkJAa1nFFIqrs28a04BUdhRa1yqQG5oz856NNM="; };
              x86_64-darwin = { name = "darwin-x64"; hash = "sha256-2sbUujIZqyUIOzs5qC100bm7KSkT8TIt/SB+CRUcf4A="; };
              x86_64-linux = { name = "linux-x64"; hash = "sha256-kJvImTY6No9fSCSU3+IgYVEO4zidGjTn7htN1qJv1RI="; };
              aarch64-linux = { name = "linux-arm64"; hash = "sha256-n18s95k/AyqItViSE4hmKZnQ7F962OlO2xQmEb5vMMU="; };
            };
            asset = assets.${system} or (throw "tsc-rs: no release asset for ${system}");
          in
          pkgs.stdenvNoCC.mkDerivation {
            pname = "tsc-rs";
            inherit version;
            src = pkgs.fetchurl {
              url = "https://github.com/pingdotgg/ts-rust/releases/download/v${version}/tsc-rs-${version}-${asset.name}.tar.gz";
              inherit (asset) hash;
            };
            nativeBuildInputs = [ pkgs.makeWrapper ]
              ++ pkgs.lib.optionals pkgs.stdenv.hostPlatform.isLinux [ pkgs.autoPatchelfHook ];
            buildInputs = pkgs.lib.optionals pkgs.stdenv.hostPlatform.isLinux [ pkgs.stdenv.cc.cc.lib ];
            dontConfigure = true;
            dontBuild = true;
            # The binary looks for its lib.*.d.ts files next to itself, so keep
            # the archive layout intact and expose a wrapper as `tsc-rs`.
            installPhase = ''
              runHook preInstall
              mkdir -p $out/lib/tsc-rs $out/bin
              cp -r . $out/lib/tsc-rs/
              makeWrapper $out/lib/tsc-rs/tsc $out/bin/tsc-rs
              runHook postInstall
            '';
            meta = with pkgs.lib; {
              description = "Experimental Rust port of the TypeScript 7 compiler (tsc)";
              homepage = "https://github.com/pingdotgg/ts-rust";
              license = licenses.mit;
              mainProgram = "tsc-rs";
              platforms = builtins.attrNames assets;
            };
          };
      in
      {
        packages.tsc-rs = tsc-rs;

        # `nix run .#tsc-rs -- <tsc args>` runs the checker; `nix run .#lint-ts-rs`
        # runs the repo lint on it. `pnpm lint:ts-rs` falls back to the former
        # when tsc-rs is not already on PATH (i.e. outside the dev shell).
        apps.tsc-rs = flake-utils.lib.mkApp { drv = tsc-rs; };
        apps.lint-ts-rs = flake-utils.lib.mkApp {
          drv = pkgs.writeShellApplication {
            name = "lint-ts-rs";
            runtimeInputs = [ tsc-rs ];
            text = "exec tsc-rs -p tsconfig.lint.json";
          };
        };

        devShells.default = pkgs.mkShell {
          packages = [
            pkgs.deno
            pkgs.nodejs_22
            pkgs.pnpm
            pkgs.gh
            pkgs.git
            tsc-rs
          ];

        # shellHook = ''
        #   echo "bunnynet-typescript dev shell"
        #   echo "  deno    $(deno --version | head -n1)"
        #   echo "  node    $(node --version)"
        #   echo "  pnpm    $(pnpm --version)"
        #   echo "  tsc-rs  $(tsc-rs --version) (TypeScript 7 port, experimental)"
        #   echo ""
        #   echo "Common tasks:"
        #   echo "  pnpm build              # tsc -b"
        #   echo "  pnpm check              # type-check"
        #   echo "  pnpm lint               # deno lint + tsc with Effect diagnostics"
        #   echo "  pnpm lint:ts-rs         # the same lint on the tsc-rs engine"
        #   echo "  pnpm test               # vitest"
        #   echo "  pnpm specs:check        # detect upstream OpenAPI drift"
        #   echo "  pnpm codegen            # regenerate every client"
        #   echo "  pnpm changeset          # create a changeset"
        # '';
        };

        formatter = pkgs.nixpkgs-fmt;
      });
}
