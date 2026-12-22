public class Main {
  public static void main(String[] args) {
    int[] a = {7, 14};
    int[] b = {7, 14};
    System.out.print((a == b) + " ");
    System.out.print(a.equals(b) + " ");
    System.out.print(a[0] == b[0]);
  }
}
