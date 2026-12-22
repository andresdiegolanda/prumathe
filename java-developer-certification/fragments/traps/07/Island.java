public class Island {
  public static void main(String[] args) {
    Member a = new Member();
    a.friend = new Member();
    a.friend.friend = a;
    a = null;
    System.out.println("here");
  }
}

class Member {
  Member friend;
}
