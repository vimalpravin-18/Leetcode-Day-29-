/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var deleteDuplicates = function(head) {
    // Create a dummy node pointing to the head.
    const dummy = new ListNode(0, head);
    
    // 'prev' points to the last node that is part of the non-duplicate list.
    let prev = dummy;
    
    // 'curr' traverses the list.
    let curr = head;
    
    while (curr) {
        // If duplicates are found:
        // Check if curr.next exists and has the same value as curr.
        if (curr.next && curr.val === curr.next.val) {
            // Skip all consecutive duplicate nodes.
            while (curr.next && curr.val === curr.next.val) {
                curr = curr.next;
            }
            // After skipping duplicates, link prev.next to the node AFTER the duplicates.
            // This effectively removes the entire duplicate sequence.
            prev.next = curr.next;
        } else {
            // No duplicates for the current node, so it's part of the result.
            // Move 'prev' forward.
            prev = curr;
        }
        
        // Advance 'curr' to the next node in the original list.
        curr = curr.next;
    }
    
    // The cleaned list starts from dummy.next.
    return dummy.next;
};
