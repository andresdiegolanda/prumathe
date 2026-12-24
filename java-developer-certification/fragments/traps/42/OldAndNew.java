public class OldAndNew {
  public static void main(String[] args) {
    Runnable r = () -> { };
    var a = new Thread(r);
    var b = Thread.ofVirtual()
        .unstarted(r);
    System.out.println(a.isVirtual());
    System.out.println(b.isVirtual());
  }
}
