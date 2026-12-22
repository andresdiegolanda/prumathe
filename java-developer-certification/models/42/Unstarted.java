public class Unstarted {
  static void hi() {
    System.out.println("hi");
  }
  public static void main(String[] args)
      throws Exception {
    Thread v = Thread.ofVirtual()
        .name("v")
        .unstarted(() -> hi());
    v.join();
    System.out.println(v.getState());
  }
}
