import java.util.List;

public class Common {
  public static void main(String[] args) {
    for (int i = 1; i <= 8; i++) {
      try {
        run(i);
        System.out.println(i + " fine");
      } catch (RuntimeException e) {
        System.out.println(i + " " + e.getClass().getSimpleName());
      }
    }
  }

  static void run(int i) {
    String none = null;
    Object text = "21";
    int[] days = {14, 21};
    int zero = 0;
    switch (i) {
      case 1 -> none.length();
      case 2 -> days[2] = 7;
      case 3 -> days[0] = 310 / zero;
      case 4 -> days[0] = (Integer) text;
      case 5 -> days[0] = Integer.parseInt("21 days");
      case 6 -> List.of(14, 21).add(7);
      case 7 -> "Dune".charAt(4);
      default -> System.out.println(310.0 / zero);
    }
  }
}
