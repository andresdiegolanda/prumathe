public class Main {
  public static void main(String[] args) {
    String a = "Ulysses";
    String b = new String("Ulysses");
    System.out.print((a == b) + " ");
    b = b.intern();
    System.out.print(a == b);
  }
}
