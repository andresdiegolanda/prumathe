public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
record Book(int pages) {
  Book(String title) { this.pages = 1; }
}
