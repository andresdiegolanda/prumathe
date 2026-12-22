public class Main {
  public static void main(String[] args) {
    String[] names = {"a", "b"};
    Runnable[] all = new Runnable[2];
    for (int i = 0; i < 2; i++) {
      String s = names[i];
      all[i] = () -> System.out.print(s);
    }
    System.out.print("c");
    for (Runnable r : all) r.run();
    System.out.println();
  }
}
