import java.util.*;
public class Main {
  public static void main(String[] args) {
    int[][] days = new int[2][];
    Arrays.setAll(days, i -> new int[3]);
    days[0][1] = 5;
    System.out.println(days[1][1]);
  }
}
