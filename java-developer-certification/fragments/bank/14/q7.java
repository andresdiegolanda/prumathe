public class Main {
  public static void main(String[] args) {
    int[] a = {1, 2, 3};
    for (int n : a) {
      n = n * 2;
      a[2] = n;
    }
    System.out.println(a[2]);
  }
}
