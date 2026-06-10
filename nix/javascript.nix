{
  pkgs,
  lib,
  ...
}: {
  languages.javascript = {
    enable = true;
    pnpm.enable = true;
  };
}
