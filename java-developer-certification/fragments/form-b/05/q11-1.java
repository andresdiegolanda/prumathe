public class Main {
  public static void main(String[] args) {
    Integer fee = null;
    boolean late = false;
    Object a = late ? "none" : fee;
    System.out.println(a);
    Integer b = late ? 5 : fee;
    System.out.println(b);
  }
}
