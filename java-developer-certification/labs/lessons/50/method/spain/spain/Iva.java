package spain;

import tax.Tax;

public class Iva implements Tax {
  private final String name;

  private Iva(String name) { this.name = name; }

  public static Tax provider() { return new Iva("from provider()"); }

  public String name() { return name; }
}
