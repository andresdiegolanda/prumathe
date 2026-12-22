import java.util.Arrays;

public class NotTheirs {
  public static void main(String[] args) {
    int[] a = {14, 21}, b = {14, 21};
    System.out.println(a.equals(b) + " " + Arrays.equals(a, b));
    StringBuilder x = new StringBuilder("Dune"), y = new StringBuilder("Dune");
    System.out.println(x.equals(y) + " " + x.toString().equals(y.toString()));
    Integer days = 14;
    System.out.println(days.equals(14) + " " + days.equals(14L));
  }
}
