public class Steps {
  public static void main(String[] args) {
    new Member("Ana");
    new Member("Luis");
  }
}

class Member {
  { System.out.println("block one"); }

  Member(String name) {
    System.out.println("constructor " + name + ", limit " + limit);
  }

  int limit = start(3);

  { limit = limit + 1; System.out.println("block two"); }

  static int start(int n) {
    System.out.println("limit starts at " + n);
    return n;
  }
}
