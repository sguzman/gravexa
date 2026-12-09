{
  description = "Gravexa research environment";
  inputs.pilot.url = "github:sguzman/nix-pilot/e8c527c38d5464ae0e66f64dca7f2c6bf0150924";
  outputs = { pilot, ... }: {
    devShells.x86_64-linux.default = pilot.devShells.x86_64-linux.rust;
  };
}
