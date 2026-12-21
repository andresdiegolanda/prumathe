public class Methods {
  public static void main(String[] args) {
    String title = "  Dune ";
    title.strip();
    title.replace('D', 'T');
    System.out.println("[" + title + "]");
    title = title.strip().replace('D', 'T');
    System.out.println("[" + title + "]");
  }
}
