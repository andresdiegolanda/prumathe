public class Conflict {
  public static void main(String[] args) {
    System.out.println(new Loan().days());
  }
}

interface Paper {
  int days();
}

interface Online {
  default int days() {
    return 7;
  }
}

class Loan implements Paper, Online {}
