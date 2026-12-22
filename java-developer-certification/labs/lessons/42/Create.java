public class Create {
  public static void main(String[] args) throws InterruptedException {
    Runnable nothing = () -> { };
    show("new Thread", new Thread(nothing));
    show("ofPlatform().unstarted", Thread.ofPlatform().unstarted(nothing));
    show("ofVirtual().unstarted", Thread.ofVirtual().unstarted(nothing));
    Thread started = Thread.startVirtualThread(nothing);
    started.join();
    show("startVirtualThread", started);
  }

  static void show(String how, Thread t) {
    System.out.println(how + ": virtual " + t.isVirtual() + ", daemon " + t.isDaemon() + ", " + t.getState());
  }
}
