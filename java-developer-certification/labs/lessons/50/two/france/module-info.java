module france {
  requires tax;
  provides tax.Tax with france.Tva;
}
