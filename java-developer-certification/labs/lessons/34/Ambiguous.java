import java.util.function.Function;

public class Ambiguous {
  public static void main(String[] args) {
    Function<Integer, String> a = Integer::toString;
    Function<Integer, String> b = n -> n.toString();
    Function<Integer, String> c = n -> Integer.toString(n);
    Function<Integer, String> d = String::valueOf;
    Function<String, Integer> e = String::size;
  }
}
