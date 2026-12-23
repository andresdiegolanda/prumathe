import java.util.function.*;
public class WrongShape {
  public static void main(String[] args) {
    Predicate<String> p = s -> s.length();
  }
}
