package shop;

public class Main {
  public static void main(String[] args)
      throws Exception {
    var c = Class.forName(
        "tax.rates.Rates");
    var f = c.getDeclaredField("percent");
    f.setAccessible(true);
    System.out.println(f.get(null));
  }
}
