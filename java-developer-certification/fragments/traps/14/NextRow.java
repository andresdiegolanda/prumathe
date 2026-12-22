public class NextRow {
  public static void main(String[] args) {
    rows:
    for (int i = 0; i < 2; i++) {
      for (int j = 0; j < 2; j++) {
        if (j == 1) {
          continue rows;
        }
        System.out.println(i + " " + j);
      }
    }
  }
}
