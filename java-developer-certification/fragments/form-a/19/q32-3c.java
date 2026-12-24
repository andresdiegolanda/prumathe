public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
record Book(int pages) {
  Book(int pages) { this.pages = 1; }
}
