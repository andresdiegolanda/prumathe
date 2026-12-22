public class Main {
  public static void main(String[] args) {
    int n = 0;
    boolean r = n > 0 & n++ < 5;
    boolean s = n > 5 && n++ < 9;
    System.out.println(r + " " + n);
  }
}
