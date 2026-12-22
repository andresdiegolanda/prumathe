package spain;

import tax.Tax;

public class Iva implements Tax {
  public Iva(int percent) { }

  public String name() { return "IVA"; }
}
