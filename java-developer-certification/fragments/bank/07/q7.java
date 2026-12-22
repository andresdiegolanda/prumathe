public class Main {
  public static void main(String[] args) {
    System.out.println(Desk.find().open);
  }
}

class Desk {
  static int open = 3;

  static Desk find() {
    System.out.print("find ");
    return null;
  }
}
