public class Main {
  public static void main(String[] args) {
    int[] a = {4, 5}, b[] = {a, {6}, a};
    System.out.print(a.length + " ");
    System.out.print(b.length + " ");
    System.out.print(b[1].length);
  }
}
