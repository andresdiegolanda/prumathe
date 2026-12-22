public class Rounding {
  public static void main(String[] args) {
    long near = Math.round(2.5);
    System.out.println(near + " " + Math.round(-2.5));
    System.out.println(Math.floor(-2.5) + " " + Math.ceil(-2.5));
    System.out.println(Math.rint(2.5) + " " + Math.rint(3.5));
    System.out.println(true ? 1 : 2.0);
  }
}
