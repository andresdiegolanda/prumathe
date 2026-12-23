import java.util.function.*;
public class FixedFromTheStart {
  public static void main(String[] args) {
    String title = "Dune";
    Supplier<String> f = title::trim;
    title = "Emma";
    System.out.println(f.get());
  }
}
