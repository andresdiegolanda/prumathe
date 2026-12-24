import java.util.*;
public class Main {
  public static void main(String[] args) {
    int[][] days = new int[2][];
    int[] row = new int[3];
    days[0] = row; days[1] = row;
    days[0][1] = 5;
    System.out.println(days[1][1]);
  }
}
