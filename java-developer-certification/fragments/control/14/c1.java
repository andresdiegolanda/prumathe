public class Main {
  public static void main(String[] args) {
    int n = 0;
    outer:
    for (int i = 0; i < 3; i++) {
      for (int j = 0; j < 3; j++) {
        if (j == i) {
          continue outer;
        }
        n++;
      }
    }
    System.out.println(n);
  }
}
