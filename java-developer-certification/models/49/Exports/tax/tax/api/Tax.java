package tax.api;

import tax.rates.Rates;

public class Tax {
  public static int on(int price) { return price * Rates.percent / 100; }
}
