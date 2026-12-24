import java.util.stream.*;
public class NobodyAsked {
  public static void main(String[] args) {
    Stream.of("Emma", "Dune")
        .peek(s -> System.out.println(s));
    System.out.println("end");
  }
}
