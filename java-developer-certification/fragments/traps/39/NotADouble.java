import java.util.stream.*;
public class NotADouble {
  public static void main(String[] args) {
    double days = IntStream.of(21, 14)
        .average();
  }
}
