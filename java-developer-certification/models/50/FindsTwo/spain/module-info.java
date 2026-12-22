module spain {
  requires tax;
  provides tax.Tax
      with spain.Igic, spain.Iva;
}
