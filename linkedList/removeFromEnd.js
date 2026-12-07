/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
var removeNthFromEnd = function(head, n) {
    // add sentinel node at the start
    let sentinel = new ListNode()
    sentinel.next = head
    let slow = sentinel
    let fast = sentinel

    // move fast pointer ahead by n+1
    for(let i = 0; i<n; i++){
        fast = fast.next
    }

    // move both pointer until fast reaches null
    while(fast.next){
        slow = slow.next;
        fast = fast.next
    }
    slow.next = slow.next.next
    return sentinel.next
};