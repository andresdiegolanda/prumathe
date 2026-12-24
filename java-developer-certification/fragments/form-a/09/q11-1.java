public class Main {
  public static void main(String[] args) {
    byte b = 60;
    b += b++ * 2 + b;
    System.out.println(b);
  }
}
