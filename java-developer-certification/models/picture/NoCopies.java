public class NoCopies {
  public static void main(String[] args) {
    lend(0);
  }
  static void lend(int copies) {
    if (copies == 0)
      throw new Exception("no copies");
  }
}
