import java.util.*;
public class Main {
  public static void main(String[] args) {
    int[] n = {30, 10, 20};
    Arrays.sort(n);
    int a = Arrays.binarySearch(n, 20);
    int b = Arrays.binarySearch(n, 15);
    System.out.println(a + " " + b);
  }
}
