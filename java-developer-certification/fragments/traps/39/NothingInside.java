import java.util.stream.*;
public class NothingInside {
  public static void main(String[] args) {
    var big = Stream.of(96, 88)
        .filter(n -> n > 100)
        .findFirst();
    System.out.println(big.orElse(0));
    System.out.println(big.get());
  }
}
