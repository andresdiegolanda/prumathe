public class Labels {
  public static void main(String[] args) {
    outer:
    for (int row = 1; row <= 3; row++) {
      for (int seat = 1; seat <= 3; seat++) {
        if (seat == 2) continue outer;
        if (row == 3) break outer;
        System.out.println(row + " " + seat);
      }
    }
  }
}
