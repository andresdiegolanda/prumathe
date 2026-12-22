module spain {
  requires tax;
  uses tax.Tax;
  provides tax.Tax with spain.Iva;
}
