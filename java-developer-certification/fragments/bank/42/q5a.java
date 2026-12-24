public class Main {
  public static void main(String[] args) {
    Runnable r = () -> { };
    Thread t =
        new Thread(r);
    System.out.println(t.isVirtual());
  }
}
