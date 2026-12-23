import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    String s = "Dune";
    Supplier<Integer> f = s::length;
    s = "Ulysses";
    System.out.println(f.get());
  }
}
