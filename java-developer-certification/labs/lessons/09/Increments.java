public class Increments {
  public static void main(String[] args) {
    int i = 3;
    int a = i++ * 2;
    int b = ++i * 2;
    System.out.println(a + " " + b + " " + i);
    i = i++;
    System.out.println(i);
  }
}
