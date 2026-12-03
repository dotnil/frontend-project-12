{
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-26.05";

  outputs = { nixpkgs, ... }: {
    devShells = nixpkgs.lib.genAttrs [
      "x86_64-linux"
      "aarch64-linux"
      "x86_64-darwin"
      "aarch64-darwin"
    ] (system:
      let
        packageSet = nixpkgs.legacyPackages.${system};
      in
      {
        default = packageSet.mkShell {
          packages = [
            packageSet.nodejs_24
            packageSet.gnumake
            packageSet.curl
          ];
        };
      });
  };
}
