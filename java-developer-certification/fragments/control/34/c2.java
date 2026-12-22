import java.util.function.*;

public class Main {
  public static void main(String[] args) {
    Function<Integer, String> f =
        Integer::toString;
    System.out.println(f.apply(21));
  }
}
