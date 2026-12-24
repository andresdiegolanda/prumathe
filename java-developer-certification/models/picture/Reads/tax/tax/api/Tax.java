package tax.api;

public class Tax {
  public static int on(int price) {
    return price * tax.rates.Rates.percent / 100;
  }
}
