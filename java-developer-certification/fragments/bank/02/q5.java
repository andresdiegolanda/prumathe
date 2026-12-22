public class Main {
  public static void main(String[] args) {
    Member a = new Member();
    Member b = new Member();
    System.out.print((a == b) + " ");
    System.out.print(a.equals(b));
  }
}

class Member {
  int id = 5;
  public boolean equals(Object o) {
    return o instanceof Member m
        && m.id == id;
  }
}
