package spain;

import tax.Tax;

public class Iva implements Tax {
  public Iva() { int zero = 1 / 0; }

  public String name() { return "IVA"; }
}
