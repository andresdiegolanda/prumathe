package shop;
public class Main {
  public static void main(String[] args) {
    for (var t : java.util.ServiceLoader
        .load(tax.Tax.class))
      System.out.println(t.name());
    System.out.println("end");
  }
}
