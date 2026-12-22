public class Started {
  static void hi() {
    System.out.println("hi");
  }
  public static void main(String[] args)
      throws Exception {
    Thread v = Thread.ofVirtual()
        .name("v")
        .start(() -> hi());
    v.join();
    System.out.println(v.getState());
  }
}
