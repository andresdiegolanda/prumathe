public class NotOne {
  public static void main(String[] args) {
    System.out.println("never");
  }
}

@FunctionalInterface
interface Two {
  int days();

  int pages();
}

@FunctionalInterface
interface None {
  default int days() {
    return 14;
  }
}

@FunctionalInterface
abstract class Rule {
  abstract int days();
}
