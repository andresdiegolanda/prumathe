public class Main {
  public static void main(String[] args) {
    int[] a = {1, 2};
    int[] b = a.clone();
    Object o = a;
    Object c = o.clone();
    System.out.println(o.equals(c));
  }
}
