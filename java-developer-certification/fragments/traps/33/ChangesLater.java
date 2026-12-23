public class ChangesLater {
  public static void main(String[] args) {
    String title = "Dune";
    Runnable r =
        () -> System.out.println(title);
    title = "Emma";
    r.run();
  }
}
